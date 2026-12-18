import { currentUser } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { db, users } from "../../../db";
import { eq } from "drizzle-orm";


export async function post(req:NextResponse){
    const user = await currentUser()
//check if the user alredy exist or not

if(user){
    const userdata = await db.select().from(users)
    //@ts-ignore
    .where(eq(user.primaryEmailAddress?.emailAddress , users.email))
}


//if user not exist we will create a new user

    
}