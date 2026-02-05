import CustomerDetailsPage from "@/components/template/CustomerDetailsPage";
import { useRouter } from "next/router";
import { useState, useEffect } from "react";

  export default  function DetailsPage() {
  const [data, setData] = useState(null);
  const router = useRouter();
  const { customerId } = router.query;
  useEffect(() => {
    if (!router.isReady) return;
    fetch(`/api/customer/${customerId}`)
      .then((res) => res.json())
      .then((result) => setData(result.data));
  }, [router,  customerId]);
  if (!data) return <p>Is Loading....</p>;

  return <CustomerDetailsPage data={data} />;

  
}
