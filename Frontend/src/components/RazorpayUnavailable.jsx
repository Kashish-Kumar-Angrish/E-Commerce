const RazorpayUnavailable = ({ onBack }) => (
    <main className="min-h-[40vh] flex flex-col items-center justify-center gap-4 text-center">
        <h1 className="text-2xl font-medium">We are still working on it</h1>
        <p className="text-gray-600">Please select a different payment method.</p>
        <button
            type="button"
            onClick={onBack}
            className="bg-black text-white px-6 py-3 text-sm"
        >
            Back to checkout
        </button>
    </main>
)

export default RazorpayUnavailable
