import { useState } from "react";
import Form from "../module/Form";
import { useRouter } from "next/router";
import moment from "moment";
function CustomerEditPage({ data, id }) {
  const date = data.date ? moment(data.date).utc().format("YYYY-MM-DD") : "";
  const router = useRouter();
  const [form, setForm] = useState({
    name: data.name,
    lastName: data.lastName,
    email: data.email,
    phone: data.phone || "",
    postalCode: data.postalCode || "",
    products: data.products || [{}],
    date: date,
    address: data.address || "",
  });
  

  const cancelHandler = () => {
    router.push("/");
  };
  const saveHandler = async () => {
    
    const res = await fetch(`/api/edit/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ data: form }),
      headers: { "Content-Type": "application/json" },
    });
    const result = await res.json();
    if (result.status === "success") router.push("/");
  };
  return (
    <div className="customer-page">
      <h4>Edit Customer</h4>
      <Form form={form} setForm={setForm} />
      <div className="customer-page__buttons">
        <button className="first" onClick={cancelHandler}>
          Cancel
        </button>
        <button className="second" onClick={saveHandler}>
          Edit
        </button>
      </div>
    </div>
  );
}

export default CustomerEditPage;
