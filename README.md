# Cash Flow Health Indicator Tool

## About the Project

The **Cash Flow Health Indicator** is a frontend-only financial assessment tool designed to help Small and Medium Enterprises (SMEs) evaluate their short-term liquidity and cash sustainability. This tool converts real CFO/Controller decision logic into a simple web experience using only a few numeric inputs.

### Purpose

This tool supports public interest by:
- Helping SMEs detect liquidity stress early
- Reducing business failure risk
- Improving economic resilience
- Providing an open, reusable financial decision framework

The tool answers one core question: **"Can this business survive the next few months with its current cash position?"**

### Key Features

- **Simple Input Form**: Enter your monthly cash flow data with just a few fields
- **Automatic Calculations**: 
  - Net Monthly Cash Flow
  - Liquidity Cushion Ratio
  - Cash Runway (if applicable)
- **Health Classification**: 
  - 🟢 Healthy - Self-sustaining operations with strong liquidity buffer
  - 🟠 Moderate Risk - Vulnerable to short-term disruptions
  - 🔴 High Risk - Immediate liquidity stress detected
- **PDF Export**: Export results using browser's print-to-PDF functionality
- **Client-Side Only**: No backend, no data storage, complete privacy
- **No Authentication Required**: Use immediately without any sign-up

### What This Tool Is NOT

- Not a forecasting or accounting system
- Not a backend API or database system
- Not a historical data tracking tool
- Not a financial forecasting or valuation tool
- Not an audit or regulatory opinion tool

## Technology Stack

- **Next.js 15** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS** for styling
- **Client-side PDF export** (browser print-to-PDF)

## Setup Process

### Prerequisites

Before you begin, ensure you have the following installed on your system:

1. **Node.js** (version 18.0 or higher)
   - Download from [nodejs.org](https://nodejs.org/)
   - Verify installation by running: `node --version`
   - Verify npm installation: `npm --version`

2. **npm** (comes with Node.js)
   - Usually installed automatically with Node.js
   - Verify: `npm --version`

### Step 1: Download/Clone the Project

If you have the project files, navigate to the project directory:

```bash
cd /path/to/Cash Flow Health Indicator
```

If you need to clone from a repository:

```bash
git clone 
cd Cash Flow Health Indicator
```

### Step 2: Install Dependencies

Install all required project dependencies using npm:

```bash
npm install
```

This command will:
- Read the `package.json` file
- Download and install all dependencies listed in the file
- Create a `node_modules` directory with all packages
- May take a few minutes depending on your internet connection

### Step 3: Run the Development Server

Start the development server:

```bash
npm run dev
```

You should see output similar to:
```
▲ Next.js 15.x.x
- Local:        http://localhost:3000
- Ready in X.Xs
```

### Step 4: Open in Browser

Open your web browser and navigate to:

```
http://localhost:3000
```

You should now see the Cash Flow Health Indicator application running.

### Step 5: Build for Production (Optional)

To create an optimized production build:

```bash
npm run build
```

To start the production server:

```bash
npm start
```

## Usage Guide

### How to Use the Tool

1. **Enter Your Cash Flow Information**:
   - **Opening Cash Balance** (required): Cash available at the start of the period
   - **Average Monthly Cash Inflows** (required): Customer collections and operating inflows
   - **Average Monthly Cash Outflows** (required): Payroll, rent, suppliers, operating expenses
   - **Fixed Cash Obligations / Debt Payments** (optional): Loan repayments, leases, mandatory commitments

2. **Click "Calculate Cash Flow Health"**

3. **Review Your Assessment Results**:
   - View your health status (Healthy / Moderate Risk / High Risk)
   - Check calculated metrics
   - Read the plain-language explanation

4. **Export to PDF** (optional):
   - Click the "Export to PDF" button
   - Use your browser's print dialog to save as PDF
   - The PDF will include the title, all metrics, and assessment details

### Input Validation

The tool validates that:
- All required fields are filled
- No negative numbers are entered
- Monthly outflows are greater than zero
- Clear error messages are shown for invalid inputs

## Calculation Logic

### Net Monthly Cash Flow
```
Net Cash Flow = Inflows - Outflows
```
- **Positive** → cash surplus
- **Negative** → cash burn

### Cash Runway (Months)
```
Runway = Opening Cash ÷ |Net Cash Flow|
```
- Only calculated if Net Cash Flow is negative
- Represents how many months the business can continue before cash is exhausted

### Liquidity Cushion Ratio
```
Liquidity Ratio = Opening Cash ÷ Monthly Outflows
```
- Indicates how many months of expenses current cash can cover

## Health Classification

### 🟢 HEALTHY
**Criteria:**
- Net Cash Flow ≥ 0
- Liquidity Ratio ≥ 3 months

**Meaning:**
- Self-sustaining operations
- Strong liquidity buffer

**Message:**
> "The entity demonstrates healthy cash flow sustainability and adequate liquidity buffers."

### 🟠 MODERATE RISK
**Criteria:**
- Net Cash Flow slightly negative
- Liquidity Ratio between 1 and 3 months

**Meaning:**
- Dependent on timing of collections
- Vulnerable to short-term disruptions

**Message:**
> "Moderate liquidity risk identified. Active cash flow monitoring and planning are recommended."

### 🔴 HIGH RISK
**Criteria:**
- Net Cash Flow negative
- Liquidity Ratio < 1 month

**Meaning:**
- Immediate liquidity stress
- High risk of operational disruption

**Message:**
> "High liquidity risk detected. Immediate corrective action is required to avoid cash shortfall."

### Override Rule (CRITICAL)

Regardless of liquidity ratio:
- **If Net Cash Flow is negative AND Cash Runway < 3 months**
- → **Force HIGH RISK classification**

This mirrors real-world CFO decision-making and always overrides normal scoring.

## Project Structure

```
Cash Flow Health Indicator/
├── app/
│   ├── globals.css          # Global styles and print styles
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Main page component
├── components/
│   ├── ui/                  # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   └── Badge.tsx
│   ├── CashFlowForm.tsx     # Input form component
│   ├── ResultsSummary.tsx   # Results display component
│   ├── MetricCard.tsx       # Metric display card
│   ├── RiskBadge.tsx        # Risk status badge
│   └── PdfExportButton.tsx  # PDF export button
├── lib/
│   ├── calculations.ts      # Core calculation logic
│   └── validation.ts        # Input validation logic
├── Guide.md                 # Complete development guide
├── package.json             # Project dependencies
├── tsconfig.json            # TypeScript configuration
├── tailwind.config.ts       # Tailwind CSS configuration
└── README.md                # This file
```

## Available Scripts

- `npm run dev` - Start development server on http://localhost:3000
- `npm run build` - Create optimized production build
- `npm start` - Start production server
- `npm run lint` - Run ESLint to check code quality

## Important Notes

### Design Principles

- **Logic accuracy > UI sophistication**: The accuracy of calculations is more important than visual complexity
- **No data storage**: All calculations happen client-side, no data is saved or transmitted
- **No assumptions**: The tool uses only the inputs provided, no forecasting or assumptions
- **Plain language**: Results are explained in non-technical terms

### Browser Compatibility

The tool works best in modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

PDF export uses the browser's native print functionality.

## Disclaimer

**This tool provides an indicative liquidity assessment and does not replace professional financial advice.** The calculations are based on the inputs provided and should be used as a guide for cash flow monitoring purposes only.

## License

This project is designed for public interest use and supports NIW-aligned financial assessment.

## Support

If you have any questions about the Cash Flow Health Indicator Tool or would like to share with us what you have been working on, feel free to reach out via:

- **LinkedIn**: [Zunair Iqbal](https://www.linkedin.com/in/zunaira-iqbal/)
- **Email**: [zunairaiqbal01@hotmail.com](mailto:zunairaiqbal01@hotmail.com)

---

**Cash Flow Health Indicator Tool** - Helping SMEs make informed financial decisions.
