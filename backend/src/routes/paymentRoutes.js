app.post("/payments", async (req, res) => {
  try {
    const { orderID, userID, method, phone, amount } = req.body;

    if (!orderID || !userID || !method || !phone || !amount) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const newPayment = new Payment({
      orderID,
      userID,
      method,
      phone,
      amount,
    });

    router.post("/ebirr-payment", async (req, res) => {
  const { amount, customerPhone } = req.body;

  try {
    const response = await axios.post(
      `${process.env.EBIRR_BASE_URL}/payment`,
      {
        merchantId: process.env.EBIRR_MERCHANT_ID,
        amount,
        customerPhone,
      },
      {
        headers: {
          "x-api-key": process.env.EBIRR_API_KEY,
          "Content-Type": "application/json",
        },
      }
    );

    res.json({ success: true, data: response.data });
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ success: false, error: "Payment failed" });
  }
});

    await newPayment.save();

    res.status(201).json({
      message: "Payment saved successfully",
      payment: newPayment,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});
