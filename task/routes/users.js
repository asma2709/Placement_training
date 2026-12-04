import express from "express";
import mongoose from "mongoose";
import streamifier from "streamifier";
import cloudinary from "../config/cloudinary.js";
import { uploadSingleFile } from "../middleware/uploadmiddleware.js";
import User from "../models/User.js";

const router = express.Router();

function validateUserId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid user ID" });
  }

  next();
}

function requireJsonObject(req, res) {
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    res.status(400).json({ message: "Send a JSON object with Content-Type: application/json" });
    return false;
  }

  return true;
}

async function removeCloudinaryImage(publicId) {
  if (!publicId) {
    return;
  }

  try {
    await cloudinary.uploader.destroy(publicId, { resource_type: "image" });
  } catch (error) {
    console.error(`Failed to remove Cloudinary image ${publicId}:`, error);
  }
}

router.get("/", async (req, res, next) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    next(error);
  }
});

router.get("/:id", validateUserId, async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
});

router.post("/", async (req, res, next) => {
  if (!requireJsonObject(req, res)) {
    return;
  }

  try {
    const { name, email, role } = req.body;
    const user = await User.create({ name, email, role });
    res.status(201).json({ message: "User created successfully", user });
  } catch (error) {
    next(error);
  }
});

router.put("/:id", validateUserId, async (req, res, next) => {
  if (!requireJsonObject(req, res)) {
    return;
  }

  try {
    const { name, email, role } = req.body;
    const updates = {};

    if (name !== undefined) updates.name = name;
    if (email !== undefined) updates.email = email;
    if (role !== undefined) updates.role = role;

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: "Provide at least one profile field to update" });
    }

    const user = await User.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ message: "User updated successfully", user });
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", validateUserId, async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    await removeCloudinaryImage(user.filePublicId);
    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    next(error);
  }
});

router.delete("/:id/image", validateUserId, async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (!user.fileUrl && !user.filePublicId) {
      return res.status(404).json({ message: "Profile image not found" });
    }

    const publicId = user.filePublicId;
    user.fileUrl = undefined;
    user.filePublicId = undefined;
    user.fileName = undefined;
    user.fileMimeType = undefined;
    await user.save();

    await removeCloudinaryImage(publicId);
    res.status(200).json({ message: "Profile image deleted successfully", user });
  } catch (error) {
    next(error);
  }
});

router.post("/:id/upload", validateUserId, uploadSingleFile, async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (!req.file) {
      return res.status(400).json({ message: "Please select a file" });
    }

    const result = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        { folder: "mern-app/users", resource_type: "image" },
        (error, uploadResult) => {
          if (error) {
            reject(error);
          } else {
            resolve(uploadResult);
          }
        }
      );

      streamifier.createReadStream(req.file.buffer).pipe(uploadStream);
    });

    const previousPublicId = user.filePublicId;
    user.fileUrl = result.secure_url;
    user.filePublicId = result.public_id;
    user.fileName = req.file.originalname;
    user.fileMimeType = req.file.mimetype;

    try {
      await user.save();
    } catch (error) {
      await removeCloudinaryImage(result.public_id);
      throw error;
    }

    if (previousPublicId && previousPublicId !== result.public_id) {
      await removeCloudinaryImage(previousPublicId);
    }

    res.status(200).json({
      message: "File uploaded successfully",
      fileUrl: result.secure_url,
      publicId: result.public_id,
      user
    });
  } catch (error) {
    next(error);
  }
});

export default router;
