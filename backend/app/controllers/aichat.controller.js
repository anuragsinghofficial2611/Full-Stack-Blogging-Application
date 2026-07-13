const grok = require('../configs/grok.js');

const chat = async(req,res) => {
    try{
        const { message } = req.body;

        const response = await grok.chat.completions.create({
            model: "grok-4",
            messages: [
                {
                    role: "user",
                    content: message,
                }
            ]
        });
        res.json({
            success:true,
            reply: response.choices[0].message,content,
        })

    } catch(error){
        console.log(error);
        res.status(500).json({
            success: false,
            message: err.message
        })
    }
}

module.exports = { chat }