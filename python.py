import os

from memorysync import MemorySyncClient

with MemorySyncClient(
    api_key=os.environ["MEMORYSYNC_KEY"],
    base_url=os.getenv("MEMORYSYNC_BASE_URL", "https://api.memorysync.io"),
    # A key created in the dashboard while a project is selected is already
    # locked to that project. Set MEMORYSYNC_PROJECT_ID only for an
    # organization-wide key. Copy the ID from the project menu in the header.
    project_id=os.environ.get("MEMORYSYNC_PROJECT_ID") or None,
    end_user_id="starter-user",
) as client:
    memory = client.add("The user prefers concise responses.", source="starter")
    result = client.query("How should I respond to this user?", k=5)
    print(memory)
    print(result)
