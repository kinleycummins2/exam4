const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static("public"))

//string route
app.get("/course", (req, res) => {
    res.send("CIS 131 - Exam 4")
})

// array route
app.get("/pets", (req, res) => {
    const pets = [
        { id: 1, type: "dog", name: "Diesel" },
        { id: 2, type: "cat", name: "Milo" },
        { id: 3, type: "bird", name: "Sky" }
    ];
    res.json(pets);
})

// // URL parameter
// app.get("/pets/:id", (req, res) => {
//     const id = parseInt(req.params.id)
//     const pets = [
//         { id: 1, type: "dog", name: "Diesel" },
//         { id: 2, type: "cat", name: "Milo" },
//         { id: 3, type: "bird", name: "Sky" }
//     ];
//     const pet = pets.find(p => p.id === id);
//     res.json(pet)
// })

// Query string
app.get("/pets/search", (req, res) => {
    const findType = req.query.type;

    const pets = [
        { id: 1, type: "dog", name: "Diesel" },
        { id: 2, type: "cat", name: "Milo" },
        { id: 3, type: "bird", name: "Sky" }
    ];

    const filteredPets = pets.filter(p =>
        p.type.toLowerCase().includes(findType.toLowerCase())
    )
    res.json(filteredPets);
})

const PORT = 3000
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

