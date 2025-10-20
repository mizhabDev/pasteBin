const Paste = require("../model/dataModel");
const parseExpiry = require("../utils/expriyTime");
const generateRandomLink = require("../utils/generateLinks");



const getFrontPage = (req, res) => {
    try {
        return res.status(200).json("Here you can send your data")
    } catch (error) {
        console.log("something error has happen")
    }


}


const submitForm = async (req, res) => {
    try {
        console.log(req.body);
        const { title, data, catogery, expiryTime, burn } = req.body;
        if (!data) {
            return res.status(200).json({ messge: "atlest data required" })
        }
        const randomLink = generateRandomLink();

        let expiryTimeConverter = null;
        if (expiryTime) {
            expiryTimeConverter = parseExpiry(expiryTime);
            console.log(expiryTimeConverter);
        }

        const newPaste = new Paste({ title, data, catogery, expiryTime: expiryTimeConverter, burn, link: randomLink })

        await newPaste.save();



        messge = `http://localhost:5000/paste/${randomLink}`
  
        


        return res.status(200).json({ messge })
    } catch (error) {
        console.log("find eoor on submitt function", error)
    }

}

const getLinkPage = async (req, res) => {
    try {
        const findLink = await Paste.findOne({ link: req.params.link })
        if (!findLink) {
            console.log("can't find the link some time it has been expired ");
            return res.json({"message":"can't find the link some time it has been expired "});
            
        }
        console.log("this is getLinkPage function", findLink, req.params.link);

        const {title,data,catogery,expiryTime,burn,link}=findLink
        let messge=null;

        if (burn==true){
            const burnDoc =await Paste.findOneAndDelete({link:link});
            if(burnDoc){
                messge="This data is burned";
            }
        }

        
        
        console.log("to check the title is ok: ",data);
        


        return res.json({messge,findLink});

    } catch (error) {
        console.log("error find getLinkPage function in controller",error);
        

    }













}

module.exports = {
    getFrontPage,
    submitForm,
    getLinkPage,

}