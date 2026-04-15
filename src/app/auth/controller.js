import bcrypt from "bcrypt"
import { pool } from "../../db/db.js"
import { registerPayloadModel } from "./model.js"
import jwt from "jsonwebtoken"

export class AuthenticationController {
    async handleRegister(req, res) {
        try {
            
            const validationResult = await registerPayloadModel.safeParseAsync(req.body)
            if(validationResult.error) return res.status(400).json({ message: "body validation failed", error: validationResult.error.issues})
        
                const  { firstName, lastName, email, password} = validationResult.data

                const userCheckQuery = "SELECT id FROM users WHERE email = $1"
                const existingUser = await pool.query(userCheckQuery, [email])

                if(existingUser.rowCount > 0) {
                    return res.status(409).json({
                        message: "User with this email already exists"
                    })
                }

                const saltRounds = 10
                const hashedPassword = await bcrypt.hash(password, saltRounds)

                const insertQuery = `
                INSERT INTO users (first_name, last_name, email, password)
                VALUES ($1, $2, $3, $4)
                RETURNING id, first_name, last_name, email`

                const newUser = await pool.query(insertQuery, [firstName, lastName, email, hashedPassword])

                return res.status(201).json({
                    message: "user registered successfully",
                    user: newUser.rows[0]
                })

        } catch (error) {
            console.error("Registration Error:", error)
            return res.status(500).json({ message: "Internal server error"})
        }
     }

     async handleLogin(req, res) {
        try {
            const {email, password,} = req.body

            const userQuery ="SELECT * FROM users WHERE email = $1"
            const result = await pool.query(userQuery, [email])

            if(result.rowCount === 0){
                return res.status(401).json({message: "Invalid email or password"})
            }

            const user = result.rows[0]

            const isMatch = await bcrypt.compare(password, user.password)
            if(!isMatch){
                return res.status(401).json({message: "Invalid email or password"})
            }

            const token = jwt.sign(
                {id: user.id, email: user.email, firstName: user.first_name},
                "MY_SECRET_KEY",
                { expiresIn: "1h"}
            )

            return res.status(200).json({
                message: "Login successful",
                token,
                user: {id: user.id , email: user.email, firstName: user.first_name}
            })
        } catch (error) {
            console.log("Login error", error)
            return res.status(500).json({ message: "Internal server error"})
        }
     }
}

