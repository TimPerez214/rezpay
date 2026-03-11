export default function Sidebar({ activeView, setActiveView }) {

  function item(view, label) {

    const active = activeView === view;

    return (

      <div
        onClick={() => setActiveView(view)}
        className={`cursor-pointer px-4 py-2 rounded text-sm ${
          active
            ? "bg-blue-600 text-white"
            : "text-gray-400 hover:text-white hover:bg-gray-800"
        }`}
      >
        {label}
      </div>

    );

  }

  return (

    <div className="w-64 bg-[#0F172A] border-r border-gray-800 p-4">

      <div className="text-white text-lg font-semibold mb-6">
        Finance App
      </div>

      <div className="space-y-2">

        {item("dashboard", "Dashboard")}

        {item("budgets", "Budget Manager")}

        {item("rules", "Rule Manager")}

      </div>

    </div>

  );

}