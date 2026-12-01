from PIL import Image
from transformers import pipeline

MODEL_ID = "prithivMLmods/WikiArt-Style"

style_classifier = pipeline(
    "image-classification",
    model=MODEL_ID,
    device=-1,
)

# Map fine-grained WikiArt styles to Broad Art Eras
ERA_GROUPS = {
    "Renaissance": {
        "Renaissance",
        "Early Renaissance",
        "High Renaissance",
        "Northern Renaissance",
        "Proto Renaissance",
        "Mannerism (Late Renaissance)",
    },
    "Impressionism & Post-Impressionism": {
        "Impressionism",
        "Post-Impressionism",
        "Pointillism",
        "Divisionism",
        "Intimism",
        "Tonalism",
        "Luminism",
        "Cloisonnism",
        "Synthetism",
    },
    "Cubism & Futurism": {
        "Cubism",
        "Analytical Cubism",
        "Synthetic Cubism",
        "Mechanistic Cubism",
        "Cubo-Futurism",
        "Cubo-Expressionism",
        "Futurism",
        "Orphism",
        "Purism",
        "Tubism",
    },
    "Abstract & Modernism": {
        "Abstract Art",
        "Abstract Expressionism",
        "Color Field Painting",
        "Minimalism",
        "Post-Minimalism",
        "Lyrical Abstraction",
        "Suprematism",
        "Constructivism",
        "Neoplasticism",
        "Op Art",
        "Action painting",
        "Art Informel",
        "Tachisme",
        "Concretism",
        "Neo-Concretism",
        "Hard Edge Painting",
        "Post-Painterly Abstraction",
    },
    "Realism & Academic": {
        "Realism",
        "American Realism",
        "Contemporary Realism",
        "Hyper-Realism",
        "Photorealism",
        "Social Realism",
        "Socialist Realism",
        "Magic Realism",
        "Naturalism",
        "Academicism",
        "Classicism",
        "Neoclassicism",
        "Verism",
        "Costumbrismo",
        "Regionalism",
    },
    "Baroque & Rococo": {
        "Baroque",
        "Neo-baroque",
        "Rococo",
        "Neo-Rococo",
        "Tenebrism",
    },
    "Romanticism & Symbolism": {
        "Romanticism",
        "Neo-Romanticism",
        "Symbolism",
        "Orientalism",
        "Biedermeier",
    },
    "Expressionism & Fauvism": {
        "Expressionism",
        "Neo-Expressionism",
        "Figurative Expressionism",
        "Fauvism",
    },
    "Surrealism & Dada": {
        "Surrealism",
        "Dada",
        "Neo-Dada",
        "Metaphysical art",
        "Fantastic Realism",
    },
    "East Asian Traditional Art": {
        "Ukiyo-e",
        "Shin-hanga",
        "Sōsaku hanga",
        "Nihonga",
        "Yamato-e",
        "Ink and wash painting",
        "Gongbi",
        "Nanga (Bunjinga)",
        "Joseon Dynasty",
        "Zen",
    },
    "Pop Art & Street Art": {
        "Pop Art",
        "Street art",
        "Poster Art Realism",
        "Kitsch",
    },
}

# Build reverse lookup: specific_style -> broad_era
STYLE_TO_ERA = {
    style: era for era, styles in ERA_GROUPS.items() for style in styles
}


def predict_art_style(image_file, top_k=5):
    image = Image.open(image_file).convert("RGB")
    # Fetch all 137 class scores so era sums are exact
    all_results = style_classifier(image, top_k=137)

    era_totals = {}
    for item in all_results:
        era = STYLE_TO_ERA.get(item["label"], "Other Movements")
        era_totals[era] = era_totals.get(era, 0.0) + item["score"]

    broad_eras = sorted(
        [
            {"era": era, "confidence": round(score * 100, 2)}
            for era, score in era_totals.items()
        ],
        key=lambda x: x["confidence"],
        reverse=True,
    )[:3]

    top_styles = [
        {
            "style": item["label"],
            "era": STYLE_TO_ERA.get(item["label"], "Other Movements"),
            "confidence": round(item["score"] * 100, 2),
        }
        for item in all_results[:top_k]
    ]

    return {
        "broad_eras": broad_eras,
        "top_styles": top_styles,
    }
