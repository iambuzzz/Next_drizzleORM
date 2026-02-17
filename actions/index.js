"use server";

import { db } from "@/lib/db";
import { users } from "@/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

//create user
export async function createUser(formData) {
  const name = formData.get("name");
  const email = formData.get("email");
  await db.insert(users).values({ name, email });
  revalidatePath("/");
  return { message: "User Created Successfully", success: true };
}

//get all user data
export async function getAllUsers() {
  const user = await db.select().from(users);
  return (user || []).map((row) => ({ ...row }));
}

//get user by id
export async function getUserById(id) {
  const user = await db.select().from(users).where(eq(users.id, id));
  return user;
}
//update user
export async function updateUser(id, formData) {
  const name = formData.get("name");
  const email = formData.get("email");
  const isActive = formData.get("isActive") === "on";
  await db
    .update(users)
    .set({ name, email, isActive, updateAt: new Date() })
    .where(eq(users.id, id));
  revalidatePath("/");
  return { message: "User Updated Successfully", success: true };
}

//delete user
export async function deleteUser(id) {
  await db.delete(users).where(eq(users.id, id));
  revalidatePath("/");
  return { message: "User Deleted Successfully", success: true };
}
