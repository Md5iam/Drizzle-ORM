import { db } from "./db/index"
import { usersTable } from "./db/schema/users"
import { eq } from "drizzle-orm";

const main = async () =>{
    // const[created] = await db
    //     .insert(usersTable)
    //     .values({
    //         name: "Siam",
    //         age: 24,
    //         email: "siam@gmail.com"
    //     })
    //     .returning()
    // console.log("Created :", created)
    // await db.$client.end()

    const users = await db.select().from(usersTable)
    console.log("All:", users)

    const [john] = await db
        .select()
        .from(usersTable)
        .where(eq(usersTable.email, "john@example.com"))
    console.log("john:", john)

    if(!john){
        console.log("Not found")
    }else{
        console.log(john.name)
    }
      
};

main();