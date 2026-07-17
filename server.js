const express = require('express');

const app = express();


app.get("/",(req, res) => {
    res.send("Hello this is Express Server");
})

app.get("/about",(req, res) => {
    res.send("Information Technology"); 
}) 

app.get("/profile", (req, res) => {
    res.json({
        name: "เเม่อิ๋วจัดหนัก",
        department: "เทคโนโลยีสารสนเทศ",
        level: "ปวช.2"
    });
})

app.get("/address", (req, res) => {
    res.json({
        "Home_Number": 123456789,
        "Village": 4,
        "Street": "ลำพยา",
        "Soi": "ไม่มี",
        "Subdistrict": "ลำพยา",
        "District": "เมือง",
        "Province": "นครปฐม",
        "Postal Code": 73000
    });
});

app.listen(3000, () => {
    console.log("Server is Running");
});