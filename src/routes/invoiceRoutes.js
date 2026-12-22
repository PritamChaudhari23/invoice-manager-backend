const express = require("express");
const authenticateToken = require("../middlewares/authorization");
const {
  addInvoice,
  getAllInvoices,
  getInvoiceById,
  updateInvoice,
  deleteInvoice,
} = require("../controllers/invoiceControllers");

const router = express.Router();

/**
 * @openapi
 * /api/v1/invoice/addinvoice:
 *   post:
 *     tags:
 *       - Invoices
 *     summary: Create an invoice
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/InvoiceInput"
 *     responses:
 *       201:
 *         description: Invoice created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/Invoice"
 *       400:
 *         description: Invalid invoice
 *       401:
 *         description: Invalid or missing token
 *       403:
 *         description: Access denied
 */
router.post("/addinvoice", authenticateToken, addInvoice); // CREATE

/**
 * @openapi
 * /api/v1/invoice/invoices:
 *   get:
 *     tags:
 *       - Invoices
 *     summary: Get all invoices
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of invoices
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: "#/components/schemas/Invoice"
 *       401:
 *         description: Invalid or missing token
 *       403:
 *         description: Access denied
 */
router.get("/invoices", authenticateToken, getAllInvoices); // RETRIEVE ALL

/**
 * @openapi
 * /api/v1/invoice/invoices/{id}:
 *   get:
 *     tags:
 *       - Invoices
 *     summary: Get an invoice by ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Invoice found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/Invoice"
 *       400:
 *         description: Invalid invoice ID
 *       401:
 *         description: Invalid or missing token
 *       403:
 *         description: Access denied
 *       404:
 *         description: Invoice not found
 */
router.get("/invoices/:id", authenticateToken, getInvoiceById); // RETRIEVE ONE

/**
 * @openapi
 * /api/v1/invoice/invoices/{id}:
 *   put:
 *     tags:
 *       - Invoices
 *     summary: Update an invoice
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/InvoiceInput"
 *     responses:
 *       200:
 *         description: Invoice updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/Invoice"
 *       400:
 *         description: Invalid invoice or ID
 *       401:
 *         description: Invalid or missing token
 *       403:
 *         description: Access denied
 *       404:
 *         description: Invoice not found
 */
router.put("/invoices/:id", authenticateToken, updateInvoice); // UPDATE

/**
 * @openapi
 * /api/v1/invoice/invoices/{id}:
 *   delete:
 *     tags:
 *       - Invoices
 *     summary: Delete an invoice
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Invoice deleted
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Invoice deleted successfully
 *       400:
 *         description: Invalid invoice ID
 *       401:
 *         description: Invalid or missing token
 *       403:
 *         description: Access denied
 *       404:
 *         description: Invoice not found
 */
router.delete("/invoices/:id", authenticateToken, deleteInvoice); // DELETE

module.exports = router;

// ------------------------------------------------------------------------------------------------------
// // PUT modifies the entire record and PATCH modifies the parts of the record which client sends
// app.patch("/invoices/:id", authenticateToken, function (req, res) {
//   const invoiceId = req.params.id;

//   Invoice.findById(invoiceId)
//     .then((invoice) => {
//       if (!invoice) {
//         res.status(404).send("The invoice with the given ID was not found.");
//       } else {
//         if (req.body) {
//           console.log(req.body);
//           const updatedClientName = req.body.clientName || invoice.clientName;
//           const updatedAmount = req.body.amount || invoice.amount;
//           const updatedService = req.body.service || invoice.service;
//           const updatedPaymentMethod = req.body.paymentMethod || invoice.paymentMethod;
//           const updatedInvoiceDate = req.body.invoiceDate || invoice.invoiceDate;
//           const updatedIsPaid = req.body.isPaid !== undefined ? req.body.isPaid : invoice.isPaid;

//           const updatedInvoice = new Invoice(
//             invoiceId,
//             updatedClientName,
//             updatedAmount,
//             updatedService,
//             updatedPaymentMethod,
//             updatedInvoiceDate,
//             updatedIsPaid
//           );

//           updatedInvoice
//             .update()
//             .then((result) => console.log(result))
//             .catch((error) => console.log(error));

//           res.status(201).send("Invoice updated successfully");
//         }
//       }
//     })
//     .catch(() => {
//       res.status(404).send("The invoice with the given ID was not found.");
//     });
// });
