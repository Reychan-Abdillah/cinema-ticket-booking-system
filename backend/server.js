import dotenv from "dotenv";

dotenv.config();
console.log("NODE_ENV:", process.env.NODE_ENV);
const { default: app } = await import("./src/app.js");

const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
