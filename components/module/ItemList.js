import FormInput from "./FormInput";

function ItemList({ form, setForm }) {
  const { products } = form;
  const addHandler = () => {
    setForm({
      ...form,
      products: [...products, { name: "", price: "", qyt: "" }],
    });
  };
  const changeHandler = (e, index) => {
    const { name, value } = e.target;
    const newProducts = [...products];
    newProducts[index][name] = value;
    setForm({ ...form, products: newProducts });
  };

  const deleteHandler = (index) => {
    const newProducts = [...products];
    newProducts.splice(index, 1);
    setForm({ ...form, products: newProducts });
  };
  return (
    <div className="item-list">
      <p>Purchased Product</p>
      {products.map((product, index) => (
        <ProductItem
          key={index}
          changeHandler={(e) => changeHandler(e, index)}
          product={product}
          deleteHandler={() => deleteHandler(index)}
        />
      ))}
      <button onClick={addHandler}>Add Item </button>
    </div>
  );
}

export default ItemList;
function ProductItem({ product, deleteHandler, changeHandler }) {
  return (
    <div className="form-input__list" >
      <FormInput
        name="name"
        value={product.name}
        label="Product Name"
        type="text"
        onChange={changeHandler}
      />
      <div>
        <FormInput
          name="price"
          value={product.price}
          label="Price"
          type="text"
          onChange={changeHandler}
        />

        <FormInput
          name="qty"
          value={product.qty}
          label="Qty"
          type="number"
          onChange={changeHandler}
        />
      </div>
      <button onClick={deleteHandler}>Remove</button>
    </div>
  );
}
