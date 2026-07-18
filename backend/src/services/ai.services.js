const { spawn } =require ("child_process");
// node runs python file using spawn

const path =require("path");


const predictPrice = ({ BrandName, Category, MRP }) => {
  return new Promise((resolve, reject) => {

    const pythonProcess = spawn("python", [
      path.join(process.cwd(), "AI", "predict.py"),
      BrandName,
      Category,
      String(MRP)
    ]);

    let result = "";
    let error = "";

    pythonProcess.stdout.on("data", (data) => {
      result += data.toString();
    });

    pythonProcess.stderr.on("data", (data) => {
      error += data.toString();
    });

    pythonProcess.on("close", (code) => {

      if (code !== 0) {
        return reject(error);
      }

      resolve(Number(result.trim()));

    });

  });
};

module.exports = {predictPrice}