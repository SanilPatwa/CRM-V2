
import { useEffect, useState } from "react";
import LeadCard from "../components/LeadCard";

type Lead = {
  id: number;
  name: string;
  location: string;
  phone: string;
  status: string;
  temperature: string;
};             

const Leads = () => {
  const [leads,setLeads] = useState<Lead[]>([]);
  useEffect(() => {
  const loadLeads = async () => {
    const token = localStorage.getItem("token");
    const res = await fetch("http://localhost:3000/api/leads", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    if (!res.ok) return;
    setLeads(data.leads);
  };
  loadLeads();
}, []);

  return (
    <div>
      {leads.map((lead) => (
  <LeadCard key={lead.id} name={lead.name} location={lead.location} />
))}
    </div>
  );
};

export default Leads;
