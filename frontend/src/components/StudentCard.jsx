function StudentCard(props) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4 text-sm">
      <p className="font-semibold text-gray-900">{props.name}</p>
      <p className="text-gray-600">{props.email}</p>
      <p className="mt-1 text-gray-500">
        Age: {props.age} | Course: {props.course}
      </p>
    </div>
  );
}

export default StudentCard;
