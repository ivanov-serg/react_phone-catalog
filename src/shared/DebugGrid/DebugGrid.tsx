import '../../styles/_debug-grid.scss';
export const DebugGrid = () => {
  return (
    <div className="debugGrid">
      <div className="debugGrid__inner">
        {Array.from({ length: 24 }, (_, index) => (
          <div className="debugGrid__column" key={index} />
        ))}
      </div>
    </div>
  );
};
