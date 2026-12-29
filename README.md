# Medical Insurance Cost Prediction

An end-to-end Machine Learning project that predicts medical insurance charges using **Multiple Linear Regression**. The application uses a FastAPI backend and a responsive HTML, CSS and JavaScript frontend.

## Project Overview

Medical insurance costs vary depending on factors such as age, BMI, smoking habits, gender, number of children and geographical region.

This project uses historical insurance data to train a Multiple Linear Regression model and estimate insurance charges based on user-provided information.

**Note:** This application provides educational estimates, not actual insurance quotes.

## Features

- Predicts estimated medical insurance charges.
- Uses Multiple Linear Regression.
- Interactive web-based prediction form.
- FastAPI REST API integration.
- Displays model performance metrics.
- Input validation and error handling.
- Responsive frontend interface.

## Technologies Used

| Category | Technologies |
|---|---|
| Programming Language | Python |
| Machine Learning | Scikit-learn |
| Data Processing | Pandas, NumPy |
| Backend | FastAPI, Uvicorn |
| Frontend | HTML, CSS, JavaScript |
| Model Storage | Joblib / Pickle |
| Development | Google Colab, VS Code |
| Version Control | Git, GitHub |

## Dataset

**Dataset:** Medical Cost Personal Dataset

**Source:** [Kaggle – Medical Cost Personal Dataset](https://www.kaggle.com/datasets/mirichoi0218/insurance)

- Total Records: 1,338
- Total Features: 7
- Target Variable: `charges`

### Dataset Features

| Feature | Description |
|---|---|
| age | Age of the individual |
| sex | Gender |
| bmi | Body Mass Index |
| children | Number of children |
| smoker | Smoking status |
| region | Residential region |
| charges | Medical insurance charges (target) |

## Machine Learning Model

**Algorithm:** Multiple Linear Regression

### Data Preprocessing

- StandardScaler for numerical features.
- OneHotEncoder for categorical features.
- ColumnTransformer for preprocessing.
- Scikit-learn Pipeline for model training.

### Model Performance

| Evaluation Metric | Result |
|---|---:|
| MAE | $4,177.05 |
| MSE | 35,478,020.68 |
| RMSE | $5,956.34 |
| R² Score | 80.69% |
| Adjusted R² | 80.10% |
| 5-Fold CV Mean R² | 74.67% |

The model achieved an R² score of approximately 80.69% on the test dataset.

## Project Structure

```text
medical-insurance-cost-prediction/
│
├── backend/
│   ├── main.py
│   ├── requirements.txt
│   ├── insurance_model.pkl
│   └── model_metrics.json
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── render.yaml
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Shriharsh9461/medical-insurance-cost-prediction.git
```

### 2. Navigate to the Project

```bash
cd medical-insurance-cost-prediction
```

### 3. Install Backend Dependencies

```bash
cd backend
python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

### 4. Run the FastAPI Backend

```bash
uvicorn main:app --reload
```

Backend URL:

`http://127.0.0.1:8000`

API Documentation:

`http://127.0.0.1:8000/docs`

### 5. Run the Frontend

Open a separate terminal:

```bash
cd frontend
python -m http.server 5500
```

Open the application:

`http://127.0.0.1:5500`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Checks API and model status |
| GET | `/metrics` | Returns model evaluation metrics |
| POST | `/predict` | Predicts insurance charges |

## Sample Prediction Input

```json
{
  "age": 30,
  "sex": "male",
  "bmi": 25.5,
  "children": 1,
  "smoker": "no",
  "region": "southwest"
}
```

The API returns the predicted insurance charges in USD.

## Future Improvements

- Deploy the application publicly.
- Experiment with other regression algorithms.
- Improve prediction accuracy.
- Add prediction history and data visualization.
- Develop a more comprehensive analytics dashboard.

## Author

**Shriharsh Suresh Shinde**

Diploma in Artificial Intelligence and Machine Learning

Interested in Machine Learning, Data Science and AI-driven applications.

## License

This project is developed for educational and learning purposes.
