const fs = require("fs");

const filename = "data.txt";

console.log("----- File Manager  -----");

//create a file
fs.writeFile(filename, "Hello, this is a sample text file.", (err) => {
    if (err) {
        console.error("Error creating file:", err);
        return;
    }
    console.log(`File '${filename}' created successfully.`);

    //read the file
    fs.readFile(filename, "utf8", (err, data) => {
        if (err) {
            console.error("Error reading file:", err.message);
            return;
        }
        console.log(`Content of '${filename}':`);
        console.log(data);

        //update the file
        fs.appendFile(filename, "\nThis is an additional line.", (err) => {
            if (err) {
                console.error("Error updating file:", err.message);
                return;
            }
            console.log(`File '${filename}' updated successfully.`);

            //read the updated file
            fs.readFile(filename, "utf8", (err, updatedData) => {
                if (err) {
                    console.error("Error reading updated file:", err.message);
                    return;
                }
                console.log(`Updated content of '${filename}':`);
                console.log(updatedData);

                //delete the file
                fs.unlink(filename, (err) => {
                    if (err) {
                        console.log("Error deleting file:", err.message);
                        return;
                    }
                    console.log(`File '${filename}' deleted successfully.`);
                });
            });
        });
    });
});