import cors from 'cors'
import express from 'express'

const workouts = [
    {
        definitionId: 1,
        id: 1,
        startTime: new Date(),
    },
    {
        definitionId: 2,
        id: 2,
        startTime: new Date(),
    }
]
const app = express();
const port = 4000;

app.use(cors({ origin: 'http://localhost:3000'}));
app.use(express.json());

app.get('/api/workout', (request, response) => {
    console.log('request recieved');
    response.json({'workouts': workouts});
});

app.listen(port, () => {
    console.log(`Running server on port:${port}...`);
});