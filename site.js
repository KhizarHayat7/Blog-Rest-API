import { userControl} from './path/userControl.js'
import { functionality} from './commentRoutes/functionality.js'


const routes = [
    userControl,
    functionality
]
    

export const router = async (req, res) => {

    for (const route of routes) {

        const handled = await route(req, res);

        if (handled) {
            return;
        }
    }

    res.writeHead(404);
    res.end("Page Not Found");
};
