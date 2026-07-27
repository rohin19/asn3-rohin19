import express, {Request, Response} from 'express';

const app = express();
const PORT = 3000;

app.set('trust proxy', 1);

app.get('/app', (req: Request, res: Response) => {
    res.type('html').send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Asn3 Express App</title>
        </head>
        <body>
            <div>
                <h1>GET /app</h1>
                <h3>Rohin Aulakh &bull; 301595544 &bull; CMPT 372</h3>
                <a href="/app/info">GET /app/info</a>
            </div>    
        </body>
        </html>
    `);
});

app.get('/app/info', (req: Request, res: Response) => {
    res.json({
        ip: req.ip, protocol: req.protocol, hostname: req.hostname
    });
});

app.listen(PORT, "127.0.0.1", () => {
    console.log(`Server is running on http://127.0.0.1:${PORT}`);
});
