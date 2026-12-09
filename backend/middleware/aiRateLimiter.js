import {rateLimit} from "express-rate-limit";

const aiRateLimiter = rateLimit({
    windowMs: 1 * 60 * 1000, // 1 minute
    limit: 5, // limit each IP to 5 requests per windowMs
    standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
    legacyHeaders: false, // Disable the `X-RateLimit-*` headers
    message:{
        success:false,
        message:"Too many requests from this IP, please try again later"
    }
    
});

export default aiRateLimiter;