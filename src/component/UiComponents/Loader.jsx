import React from "react";

const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center h-[500px]">
      <div
        className="w-10 aspect-square"
        style={{
          backgroundImage: `
            linear-gradient(#000 0 0),
            radial-gradient(farthest-side at bottom, #000 93%, transparent),
            radial-gradient(farthest-side at top, #000 93%, transparent),
            linear-gradient(#000 0 0),
            radial-gradient(farthest-side at bottom, #000 93%, transparent),
            radial-gradient(farthest-side at top, #000 93%, transparent),
            linear-gradient(#000 0 0),
            radial-gradient(farthest-side at bottom, #000 93%, transparent),
            radial-gradient(farthest-side at top, #000 93%, transparent)
          `,
          backgroundRepeat: "no-repeat",
          animation: "loaderAnim 1s infinite alternate",
        }}
      />
      <style>{`
        @keyframes loaderAnim {
          0%, 25% {
            background-size: 8px 0, 8px 4px, 8px 4px, 8px 0, 8px 4px, 8px 4px, 8px 0, 8px 4px, 8px 4px;
            background-position:
              0 50%, 0 calc(50% - 2px), 0 calc(50% + 2px),
              50% 50%, 50% calc(50% - 2px), 50% calc(50% + 2px),
              100% 50%, 100% calc(50% - 2px), 100% calc(50% + 2px);
          }
          50% {
            background-size: 8px 100%, 8px 4px, 8px 4px, 8px 0, 8px 4px, 8px 4px, 8px 0, 8px 4px, 8px 4px;
            background-position:
              0 50%, 0 calc(0% - 2px), 0 calc(100% + 2px),
              50% 50%, 50% calc(50% - 2px), 50% calc(50% + 2px),
              100% 50%, 100% calc(50% - 2px), 100% calc(50% + 2px);
          }
          75% {
            background-size: 8px 100%, 8px 4px, 8px 4px, 8px 100%, 8px 4px, 8px 4px, 8px 0, 8px 4px, 8px 4px;
            background-position:
              0 50%, 0 calc(0% - 2px), 0 calc(100% + 2px),
              50% 50%, 50% calc(0% - 2px), 50% calc(100% + 2px),
              100% 50%, 100% calc(50% - 2px), 100% calc(50% + 2px);
          }
          95%, 100% {
            background-size: 8px 100%, 8px 4px, 8px 4px, 8px 100%, 8px 4px, 8px 4px, 8px 100%, 8px 4px, 8px 4px;
            background-position:
              0 50%, 0 calc(0% - 2px), 0 calc(100% + 2px),
              50% 50%, 50% calc(0% - 2px), 50% calc(100% + 2px),
              100% 50%, 100% calc(0% - 2px), 100% calc(100% + 2px);
          }
        }
      `}</style>
      <p className="text-lg font-semibold text-gray-700">Loading...</p>
    </div>
  );
};

export default Loader;
