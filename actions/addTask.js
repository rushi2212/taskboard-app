"use server";

import { prisma } from "@/lib/prisma";
import { taskSchema } from "@/lib/validation";
import { writeFile } from "fs/promises";
import path from "path";

export async function addTask(formState, formData) {
    const task = formData.get("task")?.toString();
    const file = formData.get("image");
    const result = taskSchema.safeParse({ task });

    if (!result.success) {
      return { error: result.error.issues[0].message };
    }

    let imageUrl = null;
    if(file && file.size > 0) {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const uploadDir = path.join(process.cwd(), "public", "uploads");
      const filename = `${Date.now()}-${file.name}`;
      const filepath = path.join(uploadDir, filename);

      await writeFile(filepath, buffer);
      imageUrl = `/uploads/${filename}`;
    }

    const existing = await prisma.task.findFirst({
      where: {
        title: result.data.task,
        imageUrl,
      },
    });

    if(existing) {
      return { error: "Task with this title already exists." };
    }

    if (existing) {
      return { error: "Task with this title already exists." };
    }

    await prisma.task.create({
      data: {
        title: result.data.task,
        imageUrl
      },
    });
    return { success: "Task added successfully" };
  }