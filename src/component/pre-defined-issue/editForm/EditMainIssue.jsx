import React from "react";

const EditMainIssue = ({ issueDescription, setIssueDescription }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setIssueDescription((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setIssueDescription((prev) => ({ ...prev, issue_image: file }));
    }
  };

  return (
    <div className="border p-4 rounded-lg shadow-md">
      <h3 className="text-lg font-medium">Issue Details</h3>

      <div className="mt-2">
        <label className="block text-sm font-medium text-gray-700">Issue Title</label>
        <input
          type="text"
          name="issue_title"
          value={issueDescription.issue_title}
          onChange={handleChange}
          className="mt-1 block w-full border rounded px-3 py-2"
          placeholder="Enter issue title"
          disabled
        />
      </div>

      <div className="mt-2">
        <label className="block text-sm font-medium text-gray-700">Issue Description</label>
        <textarea
          name="issue_description"
          value={issueDescription.issue_description}
          onChange={handleChange}
          className="mt-1 block w-full border rounded px-3 py-2"
          placeholder="Enter issue description"
          disabled

        />
      </div>

      {/* <div className="mt-2">
        <label className="block text-sm font-medium text-gray-700">Issue Image</label>
        {typeof issueDescription.issue_image === "string" ? (
          <div className="flex gap-2 items-center">
            <a
              href={issueDescription.issue_image}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline"
            >
              View Current Image
            </a>
            <span className="text-gray-500">or Upload New</span>
          </div>
        ) : null}
        <input
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="mt-1 block w-full border rounded px-3 py-2"
          disabled

        />
      </div> */}
    </div>
  );
};

export default EditMainIssue;
