import express, { Request, Response } from 'express'
import { config } from './config'

const app = express()

app.use(express.json())

app.get('/', (req: Request, res: Response) => {
    res.status(200).json({
        message: "Healthy"
    })
})

app.listen(config.PORT, () => {
    console.log(`Server is running on http://localhost:${config.PORT}`);
})