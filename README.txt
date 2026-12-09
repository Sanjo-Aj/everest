EVEREST CAR ACCESSORIES - CLIENT PROJECT STARTER
===============================================

This is a free-to-run Django starter with:
- Owner login at /owner/login/
- Django product management at /admin/catalog/accessory/
- Public accessories feed at /api/accessories/
- Product image upload, categories, price, description and visibility toggle
- Public product grid that loads products from Django
- No public Add/Delete buttons. Only authenticated site owner manages products.

LOCAL SETUP (VS CODE)
---------------------
1. Extract this folder.
2. Open the extracted folder in VS Code.
3. Open Terminal > New Terminal.
4. Create and activate a virtual environment:

   Windows:
   py -m venv myenv
   myenv\Scripts\activate

   Mac/Linux:
   python3 -m venv myenv
   source myenv/bin/activate

5. Install packages:

   pip install -r requirements.txt

6. Create database tables:

   python manage.py makemigrations catalog
   python manage.py migrate

7. Create the owner account:

   python manage.py createsuperuser

   Choose the client's username and a strong password. Do not share your own
   personal account. This is the only account the client should use.

8. Start the website:

   python manage.py runserver

9. Open:
   Website:       http://127.0.0.1:8000/
   Owner login:   http://127.0.0.1:8000/owner/login/
   Product admin: http://127.0.0.1:8000/admin/catalog/accessory/

OWNER WORKFLOW
--------------
Log in, open "Accessories", and add a product. Upload a photo, choose category,
enter price/description and save. It appears on the public website automatically.
Use "is visible" to hide a product without deleting it.

IMPORTANT: YOUR EXISTING WEBSITE DESIGN
--------------------------------------
The home.html included here is a minimal starter page because the complete
original HTML file was not provided in the chat. To preserve your exact design:
- Copy your existing homepage HTML into templates/home.html.
- Keep the product grid container with id="accessoriesGrid".
- Keep search input id="accessorySearch" if you use search.
- Keep category buttons with data-acc-filter="Accessories", "Spare Parts", etc.
- Remove the old localStorage product-management code from your old main.js.
  Do not keep the old public Add Accessory / Remove buttons.
- Include this script at the bottom of your homepage:
  <script src="{% static 'js/catalog.js' %}"></script>
  Also add {% load static %} at the top of the template.
- Use the existing CSS; static/css/site.css is only a basic fallback.

FREE LOCAL USE VS PUBLIC CLIENT WEBSITE
--------------------------------------
This runs free on your computer. To publish it, hosting and image storage must
be configured. Free hosting providers have sleep, quota and persistence limits.
Do not promise permanent free hosting or permanent image storage to the client.
For production, set DEBUG=False, use a strong SECRET_KEY from environment
variables, configure ALLOWED_HOSTS, HTTPS, database backups and persistent
media storage. Never upload db.sqlite3, media/, passwords or SECRET_KEY to GitHub.

Do not use the included development settings unchanged for a public production
deployment.
