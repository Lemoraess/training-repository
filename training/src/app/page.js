import FormTasks from "./formTasks";
import Date from "./Date";

export default function Home() {
  const tasks = [];

  return (
    <div className="m-9">
      <h1 className="text-center underline mt-3">To Do list</h1>
      <h2 className="text-center">My routine app</h2>
      <h2>
        Day <small>date</small>{" "}
      </h2>

      <div className="md:flex space-x-6">
        <div className="md:flex-auto bg-violet-200 rounded-sm mb-6">
          <h3 className="text-gray-600 ms-2 underline">Work</h3>
          <FormTasks />
        </div>
        <div className="md:flex-auto bg-violet-200 rounded-sm mb-6">
          <h3 className="text-gray-600 ms-2 underline">Health</h3>
          <hr />
          <br />
          <hr />
          <br />
          <hr />
          <br />
        </div>
        <div className="md:flex-auto bg-violet-200 rounded-sm mb-6">
          <h3 className="text-gray-600 ms-2 underline">Mental Health</h3>
          <hr />
          <br />
          <hr />
          <br />
          <hr />
          <br />
        </div>
        <div className="md:flex-auto bg-violet-200 rounded-sm mb-6">
          <h3 className="text-gray-600 ms-2 underline">Relantionship</h3>
          <hr />
          <br />
          <hr />
          <br />
          <hr />
          <br />
        </div>
        <div className="md:flex-auto bg-violet-200 rounded-sm mb-6">
          <h3 className="text-gray-600 ms-2 underline">Fun</h3>
          <hr />
          <br />
          <hr />
          <br />
          <hr />
          <br />
        </div>
      </div>

      <h2>Week</h2>

      <div className="md:flex space-x-6">
        <div className="md:flex-auto  bg-blue-200 rounded-sm mb-6">
          <Date />
          <hr />
          <br />
          <hr />
          <br />
          <hr />
          <br />
        </div>
        <div className="md:flex-auto  bg-blue-200 rounded-sm mb-6">
          <Date />
          <hr />
          <br />
          <hr />
          <br />
          <hr />
          <br />
        </div>
        <div className="md:flex-auto  bg-blue-200 rounded-sm mb-6">
          <Date />
          <hr />
          <br />
          <hr />
          <br />
          <hr />
          <br />
        </div>
        <div className="md:flex-auto  bg-blue-200 rounded-sm mb-6">
          <Date />
          <hr />
          <br />
          <hr />
          <br />
          <hr />
          <br />
        </div>
        <div className="md:flex-auto  bg-blue-200 rounded-sm mb-6">
          <Date />
          <hr />
          <br />
          <hr />
          <br />
          <hr />
          <br />
        </div>
        <div className="md:flex-auto  bg-blue-200 rounded-sm mb-6">
          <Date />
          <hr />
          <br />
          <hr />
          <br />
          <hr />
          <br />
        </div>
        <div className="md:flex-auto  bg-blue-200 rounded-sm mb-6">
          <Date />
          <hr />
          <br />
          <hr />
          <br />
          <hr />
          <br />
        </div>
      </div>

      <h2>Month</h2>

      <div className="md:flex space-x-6">
        <div className="md:flex-auto p-9 bg-emerald-200 rounded-sm mb-6">
          <h3>date</h3>
        </div>
        <div className="md:flex-auto p-9 bg-emerald-200 rounded-sm mb-6">
          <h3>date</h3>
        </div>
        <div className="md:flex-auto p-9 bg-emerald-200 rounded-sm mb-6">
          <h3>date</h3>
        </div>
        <div className="md:flex-auto p-9 bg-emerald-200 rounded-sm mb-6">
          <h3>date</h3>
        </div>
        <div className="md:flex-auto p-9 bg-emerald-200 rounded-sm mb-6">
          <h3>date</h3>
        </div>
        <div className="md:flex-auto p-9 bg-emerald-200 rounded-sm mb-6">
          <h3>date</h3>
        </div>
        <div className="md:flex-auto p-9 bg-emerald-200 rounded-sm mb-6">
          <h3>date</h3>
        </div>
      </div>
      <div className="md:flex space-x-6">
        <div className="md:flex-auto p-9 bg-emerald-200 rounded-sm mb-6">
          <h3>date</h3>
        </div>
        <div className="md:flex-auto p-9 bg-emerald-200 rounded-sm mb-6">
          <h3>date</h3>
        </div>
        <div className="md:flex-auto p-9 bg-emerald-200 rounded-sm mb-6">
          <h3>date</h3>
        </div>
        <div className="md:flex-auto p-9 bg-emerald-200 rounded-sm mb-6">
          <h3>date</h3>
        </div>
        <div className="md:flex-auto p-9 bg-emerald-200 rounded-sm mb-6">
          <h3>date</h3>
        </div>
        <div className="md:flex-auto p-9 bg-emerald-200 rounded-sm mb-6">
          <h3>date</h3>
        </div>
        <div className="md:flex-auto p-9 bg-emerald-200 rounded-sm mb-6">
          <h3>date</h3>
        </div>
      </div>
      <div className="md:flex space-x-6">
        <div className="md:flex-auto p-9 bg-emerald-200 rounded-sm mb-6">
          <h3>date</h3>
        </div>
        <div className="md:flex-auto p-9 bg-emerald-200 rounded-sm mb-6">
          <h3>date</h3>
        </div>
        <div className="md:flex-auto p-9 bg-emerald-200 rounded-sm mb-6">
          <h3>date</h3>
        </div>
        <div className="md:flex-auto p-9 bg-emerald-200 rounded-sm mb-6">
          <h3>date</h3>
        </div>
        <div className="md:flex-auto p-9 bg-emerald-200 rounded-sm mb-6">
          <h3>date</h3>
        </div>
        <div className="md:flex-auto p-9 bg-emerald-200 rounded-sm mb-6">
          <h3>date</h3>
        </div>
        <div className="md:flex-auto p-9 bg-emerald-200 rounded-sm mb-6">
          <h3>date</h3>
        </div>
      </div>
      <div className="md:flex space-x-6">
        <div className="md:flex-auto p-9 bg-emerald-200 rounded-sm mb-6">
          <h3>date</h3>
        </div>
        <div className="md:flex-auto p-9 bg-emerald-200 rounded-sm mb-6">
          <h3>date</h3>
        </div>
        <div className="md:flex-auto p-9 bg-emerald-200 rounded-sm mb-6">
          <h3>date</h3>
        </div>
        <div className="md:flex-auto p-9 bg-emerald-200 rounded-sm mb-6">
          <h3>date</h3>
        </div>
        <div className="md:flex-auto p-9 bg-emerald-200 rounded-sm mb-6">
          <h3>date</h3>
        </div>
        <div className="md:flex-auto p-9 bg-emerald-200 rounded-sm mb-6">
          <h3>date</h3>
        </div>
        <div className="md:flex-auto p-9 bg-emerald-200 rounded-sm mb-6">
          <h3>date</h3>
        </div>
      </div>
      <div className="md:flex space-x-6">
        <div className="md:flex-auto p-9 bg-emerald-200 rounded-sm mb-6">
          <h3>date</h3>
        </div>
        <div className="md:flex-auto p-9 bg-emerald-200 rounded-sm mb-6">
          <h3>date</h3>
        </div>
        <div className="md:flex-auto p-9 bg-emerald-200 rounded-sm mb-6">
          <h3>date</h3>
        </div>
        <div className="md:flex-auto p-9 bg-emerald-200 rounded-sm mb-6">
          <h3>date</h3>
        </div>
        <div className="md:flex-auto p-9 bg-emerald-200 rounded-sm mb-6">
          <h3>date</h3>
        </div>
        <div className="md:flex-auto p-9 bg-emerald-200 rounded-sm mb-6">
          <h3>date</h3>
        </div>
        <div className="md:flex-auto p-9 bg-emerald-200 rounded-sm mb-6">
          <h3>date</h3>
        </div>
      </div>
      <h2>Year</h2>

      <div className="md:flex space-x-6">
        <div className="md:flex-auto p-9 bg-yellow-200 rounded-sm mb-6">
          <h3>Jan</h3>
        </div>
        <div className="md:flex-auto p-9 bg-yellow-200 rounded-sm mb-6">
          <h3>Feb</h3>
        </div>
        <div className="md:flex-auto p-9 bg-yellow-200 rounded-sm mb-6">
          <h3>Mar</h3>
        </div>
        <div className="md:flex-auto p-9 bg-yellow-200 rounded-sm mb-6">
          <h3>Apr</h3>
        </div>
      </div>
      <div className="md:flex space-x-6">
        <div className="md:flex-auto p-9 bg-yellow-200 rounded-sm mb-6">
          <h3>May</h3>
        </div>
        <div className="md:flex-auto p-9 bg-yellow-200 rounded-sm mb-6">
          <h3>Jun</h3>
        </div>
        <div className="md:flex-auto p-9 bg-yellow-200 rounded-sm mb-6">
          <h3>Jul</h3>
        </div>
        <div className="md:flex-auto p-9 bg-yellow-200 rounded-sm mb-6">
          <h3>Aug</h3>
        </div>
      </div>
      <div className="md:flex space-x-6">
        <div className="md:flex-auto p-9 bg-yellow-200 rounded-sm mb-6">
          <h3>Sep</h3>
        </div>
        <div className="md:flex-auto p-9 bg-yellow-200 rounded-sm mb-6">
          <h3>Oct</h3>
        </div>
        <div className="md:flex-auto p-9 bg-yellow-200 rounded-sm mb-6">
          <h3>Nov</h3>
        </div>
        <div className="md:flex-auto p-9 bg-yellow-200 rounded-sm mb-6">
          <h3>Dec</h3>
        </div>
      </div>
    </div>
  );
}
