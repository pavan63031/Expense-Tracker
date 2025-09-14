// const User = require('../models/User');
const xlsx = require('xlsx');
const Income = require('../models/Income');

exports.addIncome = async (req, res) => {
  const userId = req.user.id;

  try {
    const { icon, source, amount, date } = req.body;

    if (!source || !amount || !date) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newIncome = new Income({
      userId,
      icon,
      source,
      amount,
      date: new Date(date),
    });

    await newIncome.save();

    res.status(200).json(newIncome);
  } catch (error) {
    console.error("Error in addIncome:", error.message);
    res.status(500).json({ message: "Server Error" });
  }
};

exports.getAllIncome = async(req,res) => {
    const userId = req.user.id;

    try{
        const income = await Income.find({ userId }).sort({ date : -1});
        res.json(income);
    }
    catch(err){
        res.status(500).json({message : "Server Error"});
    }
}

exports.deleteIncome = async(req,res) => {
    try{
        await Income.findByIdAndDelete(req.params.id);
        res.json({ message : "Income Deleted Succesfully"});
    }
    catch(err){
        res.status(500).json({message : "Server Error"});
    }
    }


exports.downloadIncomeExcel = async (req, res) => {
  const userId = req.user.id;
  try {
    const income = await Income.find({ userId }).sort({ date: -1 });

    // Prepare data for Excel
    const data = income.map((item) => ({
      Source: item.source,
      Amount: item.amount,
      Date: item.date,
    }));

    const wb = xlsx.utils.book_new();
    const ws = xlsx.utils.json_to_sheet(data);

    xlsx.utils.book_append_sheet(wb, ws, "Income");
    const filePath = "income_details.xlsx";
    xlsx.writeFile(wb, filePath);

    res.download(filePath);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};