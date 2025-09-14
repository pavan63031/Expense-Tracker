import React, { useEffect, useState } from 'react'
import DashboardLayout from '../../components/layouts/DashboardLayout'
import IncomeOverview from '../../Income/IncomeOverview'
import axiosInstance from '../../utils/axiosInstance'
import { API_PATHS } from '../../utils/apiPaths'
import Modal from '../../components/Modal'
import AddIncomeForm from '../../Income/AddIncomeForm'
import IncomeList from '../../Income/IncomeList'
import toast from 'react-hot-toast'
import DeleteAlert from '../../components/layouts/DeleteAlert'


const Income = () => {
  const [incomeData,setIncomeData] = useState([]);
  const [OpenAddIncomeModal , setOpenAddIncomeModal] = useState(true);
  const [loading,setLoading] = useState(false);
  const[openDeleteAlert,setOpenDeleteAlert] = useState({
    show : false,
    data : null
  });

  const fetchIncomeDetails = async () => {
  if (loading) return; // prevent duplicate calls

  setLoading(true);

  try {
    const response = await axiosInstance.get(API_PATHS.INCOME.GET_ALL_INCOME);

    if (response.data) {
      setIncomeData(response.data); // ✅ set state with API response
    }
  } catch (error) {
    console.error("❌ Something went wrong while fetching income details:", error);
  } finally {
    setLoading(false);
  }
};

const deleteIncome = async (id) => {
try{
  await axiosInstance.delete(API_PATHS.INCOME.DELETE_INCOME(id));

  setOpenDeleteAlert({show : false, data : null});
  toast.success("Income Deleted Succesfully");
  fetchIncomeDetails();
}
catch(err){
  console.log(err);
}
}

 const handleAddIncome = async (income) => {
        const {source,amount,date,icon} = income;

        if(!source.trim()){
            toast.error("Source is required");
            return;
        }
        if(!amount || isNaN(amount) || Number(amount) <= 0){
            toast.error("Amount should be Valid and Greater than 0 ");
            return;
        }
        if(!date){
            toast.error("Date is required");
            return;
        }
        try{
            await axiosInstance.post(API_PATHS.INCOME.ADD_INCOME,{
                source,amount,date,icon
            });
            setOpenAddIncomeModal(false);
            toast.success("Income Added Succesfully");
            fetchIncomeDetails();
        }catch(err){
          console.error("Error Adding Income : ",
            err.response?.data?.message || err.message
          )
        }
    }


  const handleDownloadIncomeDetails = async () => {
    try{
    const response = await axiosInstance.get(API_PATHS.INCOME.DOWNLOAD_INCOME,{
      responseType : "blob",
    });

    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute("download","income_detail.xlsx");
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
    fetchIncomeDetails();
    return () => {};
  },[])

  return (
    <DashboardLayout>
      <div>
        <div>
          <div>
            <IncomeOverview 
            transactions = {incomeData}
            onAddIncome = {() => setOpenAddIncomeModal(true)}/>
          </div>
          <IncomeList 
          transactions = {incomeData}
          onDelete = {(id) => {
            setOpenDeleteAlert({show : true , data : id});
          }
          }
          onDownload = {handleDownloadIncomeDetails}
          />
        </div>
        <Modal
        isOpen = {OpenAddIncomeModal}
        onClose = {() => setOpenAddIncomeModal(false)}
        title = "Add Income">
          <AddIncomeForm  onAddIncome = {handleAddIncome}/>
          </Modal>   

          <Modal
          isOpen={openDeleteAlert.show}
          onClose={() => setOpenDeleteAlert({show  : false,data : null})}
          title ="Delete Income"
>
<DeleteAlert 
content = "Are you Sure You Want To Delete"
onDelete = {() => deleteIncome(openDeleteAlert.data)}
/>
          </Modal>
      </div>
    </DashboardLayout>
  )
}

export default Income