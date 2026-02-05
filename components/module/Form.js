import FormInput from "./FormInput";
import ItemList from "./ItemList";

function Form({ form, setForm }) {
  const changeHandler = (e) => {
    // const [name, value] = e.target;
    // setForm({...form, [form]: value})
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  return (
    <div>
      <FormInput
        name="name"
        label="Name"
        value={form.name}
        onChange={changeHandler}
        type="text"
      />
      <FormInput
        name="lastName"
        label="Last Name"
        value={form.lastName}
        onChange={changeHandler}
        type="text"
      />
      <FormInput
        name="email"
        label="Email Address"
        value={form.email}
        onChange={changeHandler}
        type="text"
      />
      <FormInput
        name="phone"
        label="Phone Number"
        value={form.phone}
        onChange={changeHandler}
        type="tel"
      />
      <FormInput
        name="address"
        label="Address"
        value={form.address}
        onChange={changeHandler}
        type="text"
      />
      <FormInput
        name="postalCode"
        label="Postal Code"
        value={form.postalCode}
        onChange={changeHandler}
        type="text"
      />
      <FormInput
        name="date"
        label="Date"
        value={form.date}
        onChange={changeHandler}
        type="date"
      />
      <ItemList form={form} setForm={setForm} />
    </div>
  );
}

export default Form;
