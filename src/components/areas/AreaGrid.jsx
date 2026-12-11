import { DragDropContext, Draggable, Droppable } from "@hello-pangea/dnd";
import { useAreas } from "@/lib/AreasContext";
import CategoryCard from "@/components/CategoryCard";
import NewAreaDialog from "@/components/areas/NewAreaDialog";

// Area cards in a draggable grid; grab the round icon to move an area.
export default function AreaGrid({ areas = [], statsByCategory = {} }) {
  const { reorderAreas } = useAreas();

  const handleDragEnd = (result) => {
    const { source, destination } = result;
    if (!destination || destination.index === source.index) return;
    const next = [...areas];
    const [moved] = next.splice(source.index, 1);
    next.splice(destination.index, 0, moved);
    reorderAreas(next);
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <Droppable droppableId="areas" direction="horizontal">
        {(provided) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {areas.map((area, index) => (
              <Draggable key={area.key} draggableId={area.key} index={index}>
                {(drag, snapshot) => (
                  <div
                    ref={drag.innerRef}
                    {...drag.draggableProps}
                    style={drag.draggableProps.style}
                    className={`pop-in ${snapshot.isDragging ? "z-20" : ""}`}
                  >
                    <CategoryCard
                      category={area}
                      dragHandleProps={drag.dragHandleProps}
                      {...statsByCategory[area.key]}
                    />
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
            <div className="pop-in">
              <NewAreaDialog />
            </div>
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
}