
const Tasks = ({ status, tasks, onDrop, onDragStart, onDragEnd }) => {
  return (
    <div
      className="drag_drop_container"
      onDrop={(e) => onDrop(e, status)}
      onDragOver={(e) => e.preventDefault()}
    >
      <h2>{status}</h2>
      <div className="drag_drop_items_container">
        {tasks?.map((item) => (
          <div
            key={item?.id}
            className="drag_items"
            draggable
            onDragStart={(e) => onDragStart(e, item)}
            onDragEnd={onDragEnd}
          >
            <p><strong>{item?.title}</strong></p>
            <span>{item?.desc}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Tasks;
