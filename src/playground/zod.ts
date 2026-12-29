import { z } from "zod"
import { createUserSchema } from "../modules/user/user.validation"

const result = createUserSchema.safeParse({
  name: "   ",
  age: -5,
  email: "abc",
})

if (!result.success) {
  console.log("message:", result.error.issues[0]?.message)
  console.log("error:", z.flattenError(result.error))
}