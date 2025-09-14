function InfoCard({ icon, label, value, color }) {
  return (
    <div className={`p-4 rounded-lg shadow-md text-white ${color}`}>
      <div className="flex items-center">
        <div className="text-3xl">{icon}</div>
        <div className="ml-4">
          <p className="text-sm">{label}</p>
          <p className="text-lg font-bold">{value}</p>
        </div>
      </div>
    </div>
  );
}

export default InfoCard;
