"""Screen crop-computing metadata before forwarding records for review."""

import re


DIRECTION = "智慧农业"


def is_agriculture_direction(value) -> bool:
    return str(value or "").strip() in (DIRECTION, "农业计算与人工智能")


CULTIVATION = re.compile(
    r"\b(?:crops?|crop[- ]?(?:type|yield|growth|rotation|stand|stress)|"
    r"cropland|crop[- ]?rows?|agronom\w*|farmland|arable|orchards?|vineyards?|"
    r"greenhouses?|irrigat\w*|fertigat\w*|weeds?|field[- ]grown|"
    r"wheat|maize|corn|rice|paddy|soybeans?|rapeseed|cotton|barley|sorghum|millet|"
    r"potato(?:es)?|tomato(?:es)?|cucumber|lettuce|strawberr\w*|sugarcane|"
    r"apples?|citrus|oranges?|grapes?|pears?|peach(?:es)?|bananas?|blueberr\w*|"
    r"pepper|eggplant|cassava|tea plants?|horticultur\w*|plantations?|cultivars?|"
    r"plant[- ]phenotyp\w*|fruit[- ](?:picking|counting|harvest\w*)|"
    r"precision agriculture|smart farm(?:ing|s)?|agricultural robots?|"
    r"agricultural water(?: management)?|agro[- ]?ecosystems?|agricultural (?:land|landscape|field)s?|"
    r"(?:crop|plant|predictive|genomic)[- ]breeding|crop improvement|"
    r"controlled[- ]environment agriculture|vertical farm(?:ing|s)?)\b",
    re.I,
)
IMAGE_CROP = re.compile(
    r"\b(?:image|video|random|center|centre|patch|region|face|object|pixel|spatial)\s+"
    r"crop(?:s|ping)?\b|\bcrop(?:ping)?\s+(?:images?|patches|pixels|videos?)\b",
    re.I,
)
COMPUTING = re.compile(
    r"\b(?:artificial intelligence|(?:deep|machine|reinforcement|transfer|federated|"
    r"self[- ]supervised)[- ]learning|neural networks?|transformers?|large language models?|llms?|xgboost|"
    r"computer vision|machine vision|(?:image|semantic|instance|point[- ]cloud) segmentation|"
    r"object detection|algorithm\w*|computer[- ]simulat\w*|process[- ]based model\w*|"
    r"(?:crop|plant) growth model\w*|genomic predict\w*|digital twin\w*|"
    r"remotely sensed|remote sensing|satellite|sentinel[- ]?[12]|landsat|"
    r"multispectral|hyperspectral|spectral ind(?:ex|ices)|lidar|unmanned aerial|drones?|uavs?|"
    r"robot\w*|autonomous|automate\w*|automation|sensor\w*|internet of things|"
    r"optim[izs]\w*|model predictive control|decision[- ]support|"
    r"geospatial|dataset\w*|benchmark\w*|data curation|data fusion|multi[- ]source data)\b",
    re.I,
)
OUTSIDE_TITLE = re.compile(
    r"\b(?:cybersecurity|cyber security|intrusion detection|malware|"
    r"dairy cattle|dairy cows?|broilers?|poultry|livestock|aquaculture|forensic|food processing)\b",
    re.I,
)
PLANT_HINT = re.compile(r"\b(?:plants?|botan\w*|seeds?|seedlings?|planting|phenotyp\w*)\b", re.I)


def has_cultivation(text: str) -> bool:
    return bool(CULTIVATION.search(IMAGE_CROP.sub(" ", text)))


def screen(title: str, abstract: str, watch: str | None) -> str:
    """Collect core agriculture journals by default (excluding outside domains); screen selective journals."""
    if OUTSIDE_TITLE.search(title):
        return "outside"
    if watch == "core":
        return "candidate"
    title_cultivation = has_cultivation(title)
    title_computing = bool(COMPUTING.search(title))
    abstract_cultivation = has_cultivation(abstract)
    if title_computing and title_cultivation:
        return "candidate"
    if (
        title_cultivation
        or (title_computing and PLANT_HINT.search(title))
        or (abstract_cultivation and (watch == "selective" or title_computing))
    ):
        return "review"
    return "outside"
