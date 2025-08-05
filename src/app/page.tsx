"use client";

import { useQuery, useMutation, gql } from '@apollo/client';
import { useState } from 'react';

const GET_USERS = gql`
  query {
    users {
      id
      name
      email
    }
  }
`;

const CREATE_USER = gql`
  mutation($name: String!, $email: String!) {
    createUser(name: $name, email: $email) {
      id
      name
    }
  }
`;

export default function Home() {
  const { data, loading, error } = useQuery(GET_USERS);
  const [createUser] = useMutation(CREATE_USER, {
    refetchQueries: [{ query: GET_USERS }]
  });

  const [form, setForm] = useState({ name: '', email: '' });

  const handleSubmit = (e: any) => {
    e.preventDefault();
    createUser({ variables: form });
    setForm({ name: '', email: '' });
  };


  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error!</p>;

  return (
    <div
      className="w-full h-full min-h-screen flex flex-col items-start justify-start gap-10 p-3">
      <h1
        className="uppercase text-3xl font-bold">
        grpahql test
      </h1>

      <div className='flex flex-row items-start justify-start gap-10'>
        {/* View Users */}
        <div className="flex flex-col items-start justify-start gap-3">
          <h2 className='uppercase text-xl font-bold'>Users</h2>
          <ul>
            {data.users.map((u: any) => (
              <li key={u.id}>{u.name} - {u.email}</li>
            ))}
          </ul>
        </div>

        {/* Add Users */}
        <div className="flex flex-col items-start justify-start gap-3">
          <h2 className='uppercase text-xl font-bold'>Add User</h2>
          <form
            onSubmit={handleSubmit}
            className='flex flex-col items-start justify-start gap-3'>
            <input
              placeholder="Name"
              className='border border-gray-500 rounded p-2'
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
            />
            <input
              placeholder="Email"
              className='border border-gray-500 rounded p-2'
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
            />
            <button
              className='px-5 py-2 bg-green-600 rounded text-white'
              type="submit">
              Create
            </button>
          </form>
        </div>
      </div>

    </div>
  );
}
