const {UserController} = require('../controllers');
const UserMiddlewares = async (req, res) => {
 try {
    console.log("object")
    const response = await UserController();
    console.log(response)
    res.status(200).json({message: response});
 } catch (error) {
    res.status(500).json({message: "Internal Server Error"});
 }
}

module.exports = UserMiddlewares;