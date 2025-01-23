import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { connectDB } from "@utils/database";
import User from "@models/user";

// console.log({
//     GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
//     GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
// });

const handler = NextAuth({
    providers: [
        GoogleProvider({
        clientId: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        })
    ],
    callbacks: {
        async session({session}) {
        
            const sessionUser = await User.findOne({
                email: session.user.email,
            });
            session.user.id = sessionUser._id.toString();
            return session;

        },
        async signIn({profile}) {
            try {
                await connectDB();
                console.log("profile", profile);
                // check if user exists
                const userExist = await User.findOne({email: profile.email});
                // if user does not exist, create user
                if (!userExist) {
                    const checkUsername = profile.name ? profile.name.replace(/\s+/g, '').toLowerCase() : profile.email.split("@")[0];
                    
                    await User.create({
                        email: profile.email,
                        username: checkUsername,
                        image: profile.picture,
                      });
                }

                return true;

                
                
            } catch (error) {
                console.log("error", error.message);
                return false;
            }
        }
    }
});
    
export { handler as GET, handler as POST };
