import { connectDB } from "@/utils/connectDB";
import Customer from "@/models/Customer";
export default async function handler(req, res) {
  try {
    await connectDB();
  } catch (error) {
    console.log(error.message);
    res
      .status(500)
      .json({ status: "failed", message: "Error in connecting to database" });
  }
  if (req.method === "PATCH") {
    const id = req.query.customerId;
    const data = req.body.data;
    try {
      const customer = await Customer.findOne({ _id: id });
      customer.name = data.name;
      customer.lastName = data.lastName;
      customer.email = data.email;
      customer.postalCode = data.postalCode;
      customer.address = data.address;
      customer.address = data.address;
      customer.phone = data.phone;
      customer.products = data.products;
      customer.date = data.date;
      customer.updatedAt = Date.now();
      await customer.save();
      res.status(200).json({ status: "success", data: customer });
    } catch (error) {
      console.log(error.message);
      res
        .status(500)
        .json({
          status: "failed",
          message: "Error in editing customer in DB ",
        });
    }
  }
}
