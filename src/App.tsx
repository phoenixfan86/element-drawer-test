import { Typography, Alert, TextField, Box, MenuItem, Stack } from "@mui/material";
import "./styles.css";
import { ChangeEvent, useState } from "react";

//Обмежуємо значення InputType
enum InputType {
  SELECT = "SELECT",
  TEXT_INPUT = "TEXT_INPUT",
}

//Типи данних для елемента
interface ParsedElement {
  row: number;
  col: number;
  label: string;
  type: InputType;
  options: string[] | string;
}

export default function App() {
  const [userInput, setUserInput] = useState<string>("");

  //тут повертаємо масив ParsedElement
  const parsedElements: ParsedElement[] = userInput
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .map((line): ParsedElement => {
      const [row, col, label, typeRaw, optionsRaw] = line.split(";");
      const type =
        typeRaw === InputType.SELECT
          ? InputType.SELECT
          : InputType.TEXT_INPUT;

      return {
        row: Number(row),
        col: Number(col),
        label,
        type,
        options:
          type === InputType.SELECT
            ? optionsRaw.split(",").map((o) => o.trim())
            : optionsRaw,
      };
    });

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setUserInput(e.target.value)
  }

  return (
    <Box className="element-drawer" sx={{ p: 3 }}>
      <Typography variant="h3" gutterBottom>
        Create an Element Drawer
      </Typography>

      <Alert severity="success" sx={{ mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Enter strings with the following format:
        </Typography>

        <Typography
          variant="caption"
          component="p"
          sx={{ mb: 2, fontFamily: "monospace" }}
        >
          rowNumber;columnNumber;inputLabel;inputType;inputOptions
        </Typography>

        <Typography variant="body1" gutterBottom>
          Example:
        </Typography>

        <Stack spacing={1} sx={{ mb: 2 }}>
          <Typography
            variant="caption"
            component="p"
            sx={{ fontFamily: "monospace" }}
          >
            1;1;gender;SELECT;Male,Female
          </Typography>
          <Typography
            variant="caption"
            component="p"
            sx={{ fontFamily: "monospace" }}
          >
            2;1;firstName;TEXT_INPUT;Enter your first name
          </Typography>
        </Stack>

        <Box component="ul" sx={{ pl: 2, m: 0 }}>
          <Typography variant="caption" component="li">
            rowNumber - Row position of the element
          </Typography>
          <Typography variant="caption" component="li">
            columnNumber - Column position of the element
          </Typography>
          <Typography variant="caption" component="li">
            inputLabel - Label text of the input element
          </Typography>
          <Typography variant="caption" component="li">
            inputType - Input type (SELECT or TEXT_INPUT)
          </Typography>
          <Typography variant="caption" component="li">
            inputOptions - For SELECT: comma-separated options. For TEXT_INPUT:
            input placeholder text
          </Typography>
        </Box>
      </Alert>

      <TextField
        label="Element Drawer"
        placeholder="1;2;First Name;TEXT_INPUT;Enter your first name"
        multiline
        fullWidth
        sx={{ mt: 2 }}
        value={userInput}
        onChange={handleInputChange}
      />
      {/*Виводимо результати*/}
      <Box sx={{
        mt: 2,
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: 3,
      }}>
        {parsedElements.map((item, i) => (
          <Box
            key={i}
            sx={{
              gridRow: item.row,
              gridColumn: item.col
            }}
          >
            {item.type === InputType.TEXT_INPUT ? (
              <TextField
                fullWidth
                label={item.label}
                placeholder={item.options as string} />
            ) : (
              <TextField fullWidth select label={item.label}>
                {(item.options as string[]).map((opt, idx) => (
                  <MenuItem key={idx} value={opt}>
                    {opt}
                  </MenuItem>
                ))}
              </TextField>
            )}
          </Box>
        ))}
      </Box>
    </Box>
  );
}
