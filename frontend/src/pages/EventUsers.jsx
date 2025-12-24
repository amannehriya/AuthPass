import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Virtuoso } from 'react-virtuoso'

const EventUsers = () => {

  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");


  let users = Array.from({ length: 100 }, (_, i) => ({
    id: i + 1,
    name: `user${i + 1}`,
    passId: `PASS${i + 1}`,
    entered: i % 3 !== 0,
  }))

   // 🧮 Calculate summary (only once using useMemo)
  const { total, enteredCount, notEnteredCount } = useMemo(() => {
    const enteredCount = users.filter((u) => u.entered).length;
    return {
      total: users.length,
      enteredCount,
      notEnteredCount: users.length - enteredCount,
    }
  }, [users]);

  // Calculate summary stats
  const totalUsers = total;
  const enteredUsers = enteredCount;
  const notEnteredUsers = notEnteredCount;



  let QueryfilterdUser = useMemo(() => {
    let x = query.toLowerCase();

    return users.filter(
      (user) =>
        user.name.toLowerCase().includes(x) ||
        user.passId.toLowerCase().includes(x)
    );
  }, [query]);

  if (query !== "") users = QueryfilterdUser;

  let statusFilteruser = useMemo(() => {
    return users.filter((user) => {

      if (filter === "Entered") {
        return user.entered;
      } else {
        return !user.entered;;
      }
    }
    )
  }, [filter])




  if(filter !== "") users = statusFilteruser;
 
  return (
    <div className="p-6 max-w-3xl mx-auto">
      {/* Top Summary Section */}
      <div className="grid grid-cols-3 gap-4 mb-6 text-center">
        <div className="bg-blue-100 p-4 rounded-2xl shadow">
          <h3 className="text-gray-700 text-sm">Total Pass Bought</h3>
          <p className="text-2xl font-bold text-blue-600">{totalUsers}</p>
        </div>
        <div className="bg-green-100 p-4 rounded-2xl shadow">
          <h3 className="text-gray-700 text-sm">Entered Event</h3>
          <p className="text-2xl font-bold text-green-600">{enteredUsers}</p>
        </div>
        <div className="bg-red-100 p-4 rounded-2xl shadow">
          <h3 className="text-gray-700 text-sm">Not Entered Yet</h3>
          <p className="text-2xl font-bold text-red-600">{notEnteredUsers}</p>
        </div>
      </div>

      {/* search bar */}
      <div className="w-full  flex gap-2 mb-8 ">
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setFilter("")
            setQuery(e.target.value)
          }}
          placeholder="Search participant...."
          className="bg-zinc-100 shadow-md w-[80%]   border border-zinc-400 focus:border-pink-600 rounded-lg p-3" />

        {/* filter */}
        <select name=""
          id="" value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="bg-zinc-200 shadow-md border border-zinc-400 p-2 rounded-lg ">
          <option value="">Filter By:</option>
          <option value="Entered">Entered</option>
          <option value="NotEntered">NotEntered</option>

        </select>
      </div>

      {/* User List Section */}
      {/* ✅ Table Header */}
      <div className="grid grid-cols-3 font-semibold text-gray-600 border-b py-2 bg-gray-100 px-3 rounded-t-lg">
        <div>Name</div>
        <div>Pass ID</div>
        <div>Status</div>
      </div>

      {/* ✅ Virtualized List */}
      <Virtuoso
        style={{ height: 500 }}
        totalCount={users.length}
        components={{
          EmptyPlaceholder:()=>(
             <div className="text-center text-gray-500 py-20">
        No users found.
      </div>
          ),
        }}
        itemContent={(index) => {
          const user = users[index];
          return (
            <div
              key={user.id}
              className="grid grid-cols-3 items-center border-b px-3 py-2 hover:bg-gray-50"
            >
              <div className="font-medium text-gray-800">{user.name}</div>
              <div className="text-gray-500 text-sm">{user.passId}</div>
              <div
                className={`text-sm font-medium ${user.entered ? "text-green-600" : "text-red-600"
                  }`}
              >
                {user.entered ? "Entered" : "Not Entered"}
              </div>
            </div>
          );
        }}
      />


    </div>
  );
};

export default EventUsers;
