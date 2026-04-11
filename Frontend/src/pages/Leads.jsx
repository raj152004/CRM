import React, { useState } from "react";
import LeadUploadForm from "../components/LeadsUploadForm";
import LeadList from "../components/LeadList";

const Leads = () => {
  const [refreshLeads, setRefreshLeads] = useState(false);

  return (
    <div className="p-6">
      <LeadUploadForm onLeadAdded={() => setRefreshLeads(!refreshLeads)} />
      <LeadList refreshFlag={refreshLeads} />
    </div>
  );
};

export default Leads;
