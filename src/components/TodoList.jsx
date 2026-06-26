import * as React from "react";
import { useState, useContext, useEffect } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import ToggleButton from "@mui/material/ToggleButton";
import Grid from "@mui/material/Grid";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Todo from "../components/Todo";
import TextField from "@mui/material/TextField";
import { TodosContext } from "../contexts/TodosContext";
import { v4 as uuidv4 } from "uuid";
export default function TodoList() {
  const { todos, setTodos } = useContext(TodosContext);
  const [tittleInput, setTittleInput] = useState("");
  const [displayedTodosType, setDisplayedTodosType] = useState("all");
  const completedTodos = todos.filter((todo) => {
    return todo.isCompleted;
  });
  const notCompletedTodos = todos.filter((todo) => {
    return !todo.isCompleted;
  });
  const handelDisplayedTodosType = (e) => {
    setDisplayedTodosType(e.target.value);
  };
  let todoToBeRendered = todos;
  if (displayedTodosType == "completed") {
    todoToBeRendered = completedTodos;
  } else if (displayedTodosType == "not-Completed") {
    todoToBeRendered = notCompletedTodos;
  }

  const handleAddClick = () => {
    if (tittleInput.trim() === "") {
      return;
    }
    const newTodo = {
      id: uuidv4(),
      tittle: tittleInput,
      details: "",
      isCompleted: false,
    };
    const updatedTodos = [...todos, newTodo];
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    setTittleInput("");
  };

  const handelEnterAdd = (e) => {
    if (e.key === "Enter") {
      handleAddClick();
    } else if (e.key === "Escape") {
      setTittleInput("");
    }
  };
  const todosJsx = todoToBeRendered.map((todo) => {
    return <Todo key={todo.id} todo={todo} />;
  });
  useEffect(() => {
    const storageTodos = JSON.parse(localStorage.getItem("todos")) ?? [];
    setTodos(storageTodos);
  }, []);
  return (
    <Container maxWidth="sm">
      <Card
        sx={{
          minWidth: 275,
          maxHeight: "80vh",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <CardContent
          sx={{
            display: "flex",
            flexDirection: "column",
            height: "100%",
            overflow: "hidden",
          }}
        >
          <Typography variant="h2" sx={{ fontWeight: "500" }}>
            {" "}
            مهامى
          </Typography>
          <Divider />
          {/* Filter Button */}
          <ToggleButtonGroup
            value={displayedTodosType}
            onChange={handelDisplayedTodosType}
            style={{
              direction: "ltr",
              justifyContent: "center",
              marginTop: "30px",
            }}
            color="primary"
            exclusive
            aria-label="Platform"
          >
            <ToggleButton value="not-Completed">غير المنجز</ToggleButton>
            <ToggleButton value="completed">المنجز</ToggleButton>
            <ToggleButton value="all">الكل</ToggleButton>
          </ToggleButtonGroup>
          <Box sx={{ flexGrow: 1, overflowY: "auto", paddingRight: "5px" }}>
            {todosJsx}
          </Box>
          <Grid sx={{ marginTop: "20px" }} spacing={2} container>
            <Grid size={8}>
              <TextField
                value={tittleInput}
                onChange={(e) => {
                  setTittleInput(e.target.value);
                }}
                onKeyDown={(e) => handelEnterAdd(e)}
                sx={{ width: "100%" }}
                id="outlined-basic"
                label="عنوان مهمة"
                variant="outlined"
              />
            </Grid>
            <Grid size={4}>
              <Button
                onClick={() => {
                  handleAddClick();
                }}
                sx={{ width: "100%", height: "100%" }}
                variant="contained"
              >
                إضافة{" "}
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Container>
  );
}
