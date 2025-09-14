import { useEffect, useState } from "react";
import React from "react";
import DashboardLayout from "../../components/layouts/DashboardLayout";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import ExpenseOverview from "../../components/Expense/ExpenseOverview";
import toast from "react-hot-toast";
import Modal from "../../components/Modal";
import ExpenseList from "../../components/Expense/ExpenseList";
import AddExpenseForm from "../../components/Expense/AddExpenseForm";
import DeleteAlert from "../../components/layouts/DeleteAlert";

function Expense() {
  const [expenseData, setExpenseData] = useState([]);
  const [OpenAddExpenseModal, setOpenAddExpenseModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [openDeleteAlert, setOpenDeleteAlert] = useState({
    show: false,
    data: null,
  });

  const fetchExpenseDetails = async () => {
    if (loading) return;
    setLoading(true);

    try {
      const response = await axiosInstance.get(API_PATHS.EXPENSE.GET_ALL_EXPENSE);
      if (response.data) {
        setExpenseData(response.data);
      }
    } catch (error) {
      console.error("❌ Something went wrong while fetching expense details:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddExpense = async (expense) => {
    const { category, amount, date, icon } = expense; // ✅ fixed

    if (!category.trim()) {
      toast.error("Category is required");
      return;
    }
    if (!amount || isNaN(amount) || Number(amount) <= 0) {
      toast.error("Amount should be valid and greater than 0");
      return;
    }
    if (!date) {
      toast.error("Date is required");
      return;
    }

    try {
      await axiosInstance.post(API_PATHS.EXPENSE.ADD_EXPENSE, {
        category,
        amount,
        date,
        icon,
      });
      setOpenAddExpenseModal(false);
      toast.success("Expense added successfully");
      fetchExpenseDetails(); // refresh list
    } catch (err) {
      console.error(
        "Error Adding Expense: ",
        err.response?.data?.message || err.message
      );
    }
  };

  const deleteExpense = async (id) => {
try{
  await axiosInstance.delete(API_PATHS.EXPENSE.DELETE_EXPENSE(id));

  setOpenDeleteAlert({show : false, data : null});
  toast.success("Expense Deleted Succesfully");
  fetchExpenseDetails();
}
catch(err){
  console.log(err);
}
}

const handleDownloadExpenseDetails = async () => {
  try{
    const response = await axiosInstance.get(API_PATHS.EXPENSE.DOWNLOAD_EXPENSE,{
      responseType : "blob",
    });

    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute("download","expense_detail.xlsx");
    document.body.appendChild(link);
    link.click();
    link.parentNode.removeChild(link);
    window.URL.revokeObjectURL(url);
  }catch(err){
console.log(err);
toast.error("Failed To Download");
  }
};


  useEffect(() => {
    fetchExpenseDetails();
  }, []);

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <ExpenseOverview
          transactions={expenseData}
          onExpenseIncome={() => setOpenAddExpenseModal(true)}
        />
        <ExpenseList 
        transactions = {expenseData}
        onDelete = {(id) =>{
          setOpenDeleteAlert({show : true,data : id});
        }}
        onDownload = {handleDownloadExpenseDetails}
        />

        <Modal
          isOpen={OpenAddExpenseModal}
          onClose={() => setOpenAddExpenseModal(false)}
          title="Add Expense"
        >
          <AddExpenseForm onAddExpense={handleAddExpense} /> {/* ✅ fixed */}
        </Modal>
         <Modal
          isOpen={openDeleteAlert.show}
          onClose={() => setOpenDeleteAlert({show  : false,data : null})}
          title ="Delete Expense"
>
<DeleteAlert 
content = "Are you Sure You Want To Delete"
onDelete = {() => deleteExpense(openDeleteAlert.data)}
/>
          </Modal>
      </div>
    </DashboardLayout>
  );
}

export default Expense;
