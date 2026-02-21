const dbconnerct = require("../db");
const UserModel = require("../models/User.model")


const deleteUser = async (email) => {
    dbconnerct();
    try {
        const user = await UserModel.findOneAndDelete({ email });

        if (!user) {
            throw new Error("User not found");
        }

        return user;
    } catch (err) {
        throw err;
    }
};
const p = deleteUser("trillionadmin@trillionak.com");
p.then((res) => {
    console.log(res);
}).catch((err) => {
    console.log(err.message);
})
