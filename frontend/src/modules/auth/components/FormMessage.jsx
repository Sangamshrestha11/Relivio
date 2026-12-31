export default function FormMessage({ error, success }) {
  if (error) {
    return (
      <p role="alert" className="rounded-lg bg-[#fbe7e7] p-3 font-medium text-[#942d34]">
        {error}
      </p>
    )
  }
  if (success) {
    return (
      <p role="status" className="rounded-lg bg-[#dcf4e8] p-3 font-medium text-[#146344]">
        {success}
      </p>
    )
  }
  return null
}
