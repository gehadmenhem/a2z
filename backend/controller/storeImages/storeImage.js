const fs=require('fs')
const path=require('path')

const storeImagebase64 = async (files) => {
  try {
    console.log("files", files);

    const base64Images = await Promise.all(
      files.map(async (file) => {
        const filePath = path.resolve(file.path);
        console.log(filePath)
        const fileData = await fs.readFile(filePath); // async read
        return fileData.toString('base64');
      })
    );

    return base64Images; // Return the array of base64 strings
  } catch (error) {
    console.error(error);
    throw new Error(error);
  }
};

module.exports={storeImagebase64}