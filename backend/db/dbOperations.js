const knexInstance = require("./dbConfig");

async function registerInventory(registerInfo,base64Images) {
  try {
    if (!registerInfo) {
      throw new Error("registration info is required to register");
    }
    const result = await knexInstance("inventory.inventory").insert(
      registerInfo
    ).returning('id');
    if (result && result.length>=1) {

      try {
        const imagesToInsert = base64Images.map((base64Str) => ({
    inventory_id: result[0].id,
    image: base64Str,
  }));
    await knexInstance.transaction(async (trx) => {
      await trx('inventory.images').insert(imagesToInsert);
    });
   
  } catch (error) {
    console.error('Error inserting images:', error);
    throw error;
  }
    
    }
   
     return('Data inserted successfully');
  } catch (error) {
    // console.log(error);
    throw new Error(error);
  }
}

async function getUser() {
  try {
    const result = await knexInstance
      .select("*")
      .from("reg.register")
      .where("first_name", "=", "gehad");

    return result;
  } catch (error) {
    console.log(error);
    throw new Error(error);
  }
}

async function getUserByEmail() {
  try {
    const result = await knexInstance
      .select("*")
      .from("reg.register")
      .where("first_name", "=", "gehad");

    return result;
  } catch (error) {
    console.log(error);
    throw new Error(error);
  }
}

module.exports = { registerInventory, getUser };
