const express = require('express');
const app = express();

const PORT = 8080 ;

app.use( express.json() );

//change
app.get('/landingpage', (req, res) => {
    res.status(200).send({
        landingpage: 'here',
        status: 'available'
    });
});

app.post('/landingpage/:id', (req, res) =>{
    const { id } = req.params;
    const { logo } = req.body;

    if (!logo) {
        res.status(418).send({ message : 'We need a logo !'})
    }

    res.send({
        landingpage: ` landingpage ${logo} and ID of ${id} `,
    })
});

app.listen(PORT, () =>
    console.log(`it's alive on http://localhost:${PORT}`)
);