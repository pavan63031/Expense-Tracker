import moment from "moment";

export const validateEmail = (email) => {
  const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
  return emailRegex.test(email);  // check the email string
};

export const addThousandsSeparator = (num) => {
  if (num == null || isNaN(num)) return "";

  const [integerPart, fractionalPart] = num.toString().split(".");
  const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  return fractionalPart
    ? `${formattedInteger}.${fractionalPart}`
    : formattedInteger;
};

// export const prepareExpenseBarChartData = (data = []) => {
//   const chartData = data.map((item) => ({
//     category: item?.category,
//     amount: item?.amount,
//   }));

//   return chartData;
// };
export const prepareExpenseBarChartData = (transactions) => {
  if (!transactions || transactions.length === 0) return [];

  return transactions.map((t) => ({
    month: new Date(t.date).toLocaleDateString("en-US", { day: "numeric", month: "short" }), // "16 Sep"
    category: t.category,
    amount: t.amount,
  }));
};


export const prepareIncomeBarChartData = (data = []) => {
  // ✅ Sort by date (newest to oldest)
  const sortedData = [...data].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );

  // ✅ Map data into chart format
  const chartData = sortedData.map((item) => ({
    month: moment(item?.date).format("DD MMM"), // e.g., "12 Sep"
    amount: item?.amount || 0,                  // fallback to 0
    source: item?.source || "Unknown",          // fallback label
  }));

  return chartData;
};

export const prepareExpenseLineChartData = (data = []) => {
  const sortedData = [...data].sort((a, b) => new Date(a.date) - new Date(b.date));

  const chartData = sortedData.map((item) => ({
    month: moment(item?.date).format('Do MMM'),
    amount: item?.amount,
    category: item?.category,
  }));

  return chartData;
};